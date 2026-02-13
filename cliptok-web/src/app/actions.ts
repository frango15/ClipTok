'use server';

import prisma from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function getPendingClips() {
    return prisma.clip.findMany({
        where: { status: 'PENDING' },
        include: { video: true },
        orderBy: { createdAt: 'desc' }
    });
}

export async function likeClip(id: string) {
    await prisma.clip.update({
        where: { id },
        data: { status: 'LIKED' }
    });
    revalidatePath('/feed');
}

export async function discardClip(id: string) {
    await prisma.clip.update({
        where: { id },
        data: { status: 'DISCARDED' }
    });
    revalidatePath('/feed');
}

export async function updateInstructions(id: string, text: string) {
    await prisma.clip.update({
        where: { id },
        data: { instructions: text } // Appends or replaces? Replaces for now.
    });
    revalidatePath('/feed');
}
