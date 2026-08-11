export interface InstagramUser {
	username: string;
	profileUrl: string;
	timestamp?: number;
}

export interface ParseResult {
	following: InstagramUser[];
	followers: InstagramUser[];
	nonFollowers: InstagramUser[];
}

export type TabType = 'following' | 'followers' | 'non-followers';

export interface TabConfig {
	id: TabType;
	label: string;
	count: number;
}
