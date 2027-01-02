import fs from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { getServerSession } from '../../../../lib/dal';
import { getAllowedLocalAsset } from '../../../../lib/mediaCatalog';

export const runtime = 'nodejs';

const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

export async function POST(request) {
  try {
    const session = await getServerSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin authentication required to migrate local media.' },
        { status: 403 }
      );
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      return NextResponse.json(
        { error: 'IMAGEKIT_PRIVATE_KEY is missing on the server.' },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const localPath = String(body?.localPath || '').trim();
    const asset = getAllowedLocalAsset(localPath);

    if (!asset) {
      return NextResponse.json(
        { error: `Path "${localPath}" is not in the allowed public media manifest.` },
        { status: 400 }
      );
    }

    const relPath = asset.localPath.replace(/^\/+/, '');
    const publicRoot = path.resolve(process.cwd(), 'public');
    const absPath = path.resolve(publicRoot, relPath);
    if (!absPath.startsWith(publicRoot + path.sep)) {
      return NextResponse.json({ error: 'Invalid file path.' }, { status: 400 });
    }

    const fileBuffer = await fs.readFile(absPath);
    const ext = path.extname(absPath).toLowerCase();
    const mime = MIME_BY_EXT[ext] || 'application/octet-stream';
    const base64DataUri = `data:${mime};base64,${fileBuffer.toString('base64')}`;

    const fileName = path.basename(absPath);
    const authHeader = `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`;

    const formData = new FormData();
    formData.append('file', base64DataUri);
    formData.append('fileName', fileName);
    formData.append('folder', asset.folder);
    formData.append('useUniqueFileName', 'false');
    formData.append('overwriteFile', 'true');
    formData.append('tags', `eyzora,${asset.category}`);

    const ikRes = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
      },
      body: formData,
    });

    if (!ikRes.ok) {
      const errJson = await ikRes.json().catch(() => ({}));
      return NextResponse.json(
        { error: errJson?.message || `ImageKit upload failed for ${asset.localPath}` },
        { status: ikRes.status || 502 }
      );
    }

    const uploaded = await ikRes.json();
    return NextResponse.json({
      ok: true,
      localPath: asset.localPath,
      folder: asset.folder,
      category: asset.category,
      label: asset.label,
      url: uploaded.url,
      fileId: uploaded.fileId,
      name: uploaded.name || fileName,
      size: uploaded.size || fileBuffer.length,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || 'Unexpected error uploading local asset to ImageKit.' },
      { status: 500 }
    );
  }
}
