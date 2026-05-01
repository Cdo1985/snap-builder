export interface TwitterAuthConfig {
  clientId: string;
  clientSecret: string;
  callbackUrl: string;
}

export const twitterAuthConfig: TwitterAuthConfig = {
  clientId: process.env.TWITTER_CLIENT_ID || '',
  clientSecret: process.env.TWITTER_CLIENT_SECRET || '',
  callbackUrl: process.env.TWITTER_CALLBACK_URL || `${process.env.NEXTAUTH_URL}/api/auth/callback/twitter`
};
