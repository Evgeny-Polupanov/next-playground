import { cookies } from "next/headers";

export async function POST() {
    (await cookies()).delete('session');
    return new Response('Logged out', { status: 200 })
}