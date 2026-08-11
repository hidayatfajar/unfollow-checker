import JSZip from 'jszip';
import type { InstagramUser, ParseResult } from '$lib/types';

const FOLLOWERS_AND_FOLLOWING_PATH = 'connections/followers_and_following';

interface FollowingEntry {
	title: string;
	string_list_data: Array<{
		href: string;
		timestamp?: number;
	}>;
}

interface FollowerEntry {
	title: string;
	string_list_data: Array<{
		href: string;
		value?: string;
		timestamp?: number;
	}>;
}

function normalizeUsername(username: string): string {
	return username.toLowerCase().trim();
}

function extractUsernameFromHref(href: string): string {
	const match = href.match(/instagram\.com\/([^/]+)\/?$/);
	return match ? match[1] : '';
}

function parseFollowingJson(jsonContent: string): InstagramUser[] {
	try {
		const data = JSON.parse(jsonContent);
		const entries: FollowingEntry[] = data.relationships_following || [];

		return entries
			.map((entry) => {
				const username = entry.title || '';
				const href = entry.string_list_data?.[0]?.href || '';
				const timestamp = entry.string_list_data?.[0]?.timestamp;

				const profileUrl = href || `https://www.instagram.com/${username}`;
				const extractedUsername = username || extractUsernameFromHref(href);

				if (!extractedUsername) return null;

				const user: InstagramUser = {
					username: normalizeUsername(extractedUsername),
					profileUrl
				};
				if (timestamp) user.timestamp = timestamp;

				return user;
			})
			.filter((user): user is InstagramUser => user !== null);
	} catch {
		console.error('Failed to parse following.json');
		return [];
	}
}

function parseFollowersJson(jsonContent: string): InstagramUser[] {
	try {
		const data = JSON.parse(jsonContent);
		const entries: FollowerEntry[] = Array.isArray(data) ? data : [];

		return entries
			.map((entry) => {
				const listData = entry.string_list_data?.[0];
				if (!listData) return null;

				const username = listData.value || entry.title || '';
				const href = listData.href || '';
				const timestamp = listData.timestamp;

				const profileUrl = href || `https://www.instagram.com/${username}`;
				const extractedUsername = username || extractUsernameFromHref(href);

				if (!extractedUsername) return null;

				const user: InstagramUser = {
					username: normalizeUsername(extractedUsername),
					profileUrl
				};
				if (timestamp) user.timestamp = timestamp;

				return user;
			})
			.filter((user): user is InstagramUser => user !== null);
	} catch {
		console.error('Failed to parse followers JSON');
		return [];
	}
}

export async function parseInstagramZip(file: File): Promise<ParseResult> {
	const zip = await JSZip.loadAsync(file);

	const followingFolder = zip.folder(FOLLOWERS_AND_FOLLOWING_PATH);
	if (!followingFolder) {
		throw new Error('Invalid Instagram data zip. Missing connections/followers_and_following folder.');
	}

	const followingFile = followingFolder.file('following.json');
	if (!followingFile) {
		throw new Error('following.json not found in the zip file.');
	}

	const followingContent = await followingFile.async('string');
	const following = parseFollowingJson(followingContent);

	const followersFiles = followingFolder.filter((name: string) => {
		return name.startsWith('followers_') && name.endsWith('.json');
	});

	if (followersFiles.length === 0) {
		throw new Error('No followers JSON files found in the zip file.');
	}

	let followers: InstagramUser[] = [];
	for (const file of followersFiles) {
		const content = await file.async('string');
		const parsed = parseFollowersJson(content);
		followers = followers.concat(parsed);
	}

	const followerUsernames = new Set(followers.map((f) => f.username));
	const nonFollowers = following.filter((f) => !followerUsernames.has(f.username));

	return {
		following,
		followers,
		nonFollowers
	};
}
