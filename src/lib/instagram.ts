const META_APP_ID = process.env.META_APP_ID;
const META_APP_SECRET = process.env.META_APP_SECRET;
const NEXTAUTH_URL = process.env.NEXTAUTH_URL;

const REDIRECT_URI = `${NEXTAUTH_URL}/api/auth/callback/instagram`;

export async function exchangeCodeForToken(code: string) {
    const formData = new URLSearchParams();
    const baseUrl = process.env.NEXTAUTH_URL || 'https://k3studio-teal.vercel.app';
    const redirectUri = `${baseUrl}/api/auth/callback/instagram`;

    console.log('Code received:', code);
    console.log('APP ID:', process.env.META_APP_ID);
    console.log('Redirect URI:', redirectUri);

    formData.append('client_id', META_APP_ID || '');
    formData.append('client_secret', META_APP_SECRET || '');
    formData.append('grant_type', 'authorization_code');
    formData.append('redirect_uri', redirectUri);
    formData.append('code', code);

    const response = await fetch('https://api.instagram.com/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
    });
    const data = await response.json();

    console.log('Token exchange response:', JSON.stringify(data));

    if (data.error_message || data.error) throw new Error(data.error_message || data.error.message || 'Error exchanging Instagram code');

    // Get long lived token
    const longLivedResponse = await fetch(
        `https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=${META_APP_SECRET}&access_token=${data.access_token}`
    );

    const longLivedData = await longLivedResponse.json();
    return longLivedData.access_token || data.access_token;
}

export async function getInstagramProfile(userAccessToken: string) {
    // With Instagram Login for Business, the token directly belongs to the IG Account.
    const profileRes = await fetch(
        `https://graph.instagram.com/v20.0/me?fields=id,username,profile_picture_url,followers_count&access_token=${userAccessToken}`
    );
    const profileData = await profileRes.json();

    if (profileData.error) {
        throw new Error(profileData.error.message);
    }

    return {
        instagramId: profileData.id,
        username: profileData.username,
        profilePicUrl: profileData.profile_picture_url,
        followersCount: profileData.followers_count || 0,
        pageId: profileData.id, // we map pageId and ig Id to be the same here
        pageName: profileData.username,
        pageToken: userAccessToken, // same token for IG
        userAccessToken
    };
}

export async function getUserMedia(instagramId: string, token: string) {
    const res = await fetch(
        `https://graph.facebook.com/v19.0/${instagramId}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&access_token=${token}`
    );
    const data = await res.json();
    return data.data; // Array of media objects
}

export async function sendDirectMessage(pageAccessToken: string, recipientId: string, message: string) {
    const res = await fetch(`https://graph.instagram.com/v20.0/me/messages?access_token=${pageAccessToken}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            recipient: { id: recipientId },
            message: { text: message }
        })
    });

    return res.json();
}

export async function replyToComment(pageAccessToken: string, commentId: string, message: string) {
    const res = await fetch(`https://graph.instagram.com/v20.0/${commentId}/replies?access_token=${pageAccessToken}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
    });

    return res.json();
}

export async function subscribeToWebhooks(pageId: string, pageAccessToken: string) {
    // With IG Login for Business, you may not need app subscriptions via pages, 
    // but if required, we can ignore this or just return true as we subscribe globally via App Dashboard for IG webhook 
    return { success: true };
}
