import { google } from 'googleapis';

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

oauth2Client.setCredentials({
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
});

const drive = google.drive({ version: 'v3', auth: oauth2Client });

export async function getFolderImages() {
  try {
    const response = await drive.files.list({
      q: `'${process.env.GOOGLE_DRIVE_FOLDER_ID}' in parents and mimeType contains 'image/'`,
      fields: 'files(id, name, thumbnailLink, webContentLink)',
    });

    return response.data.files?.map(file => ({
      id: file.id,
      name: file.name,
      // Google Drive direct link format
      url: `https://lh3.googleusercontent.com/d/${file.id}`,
    })) || [];
  } catch (error) {
    console.error('Error fetching Google Drive images:', error);
    return [];
  }
}
