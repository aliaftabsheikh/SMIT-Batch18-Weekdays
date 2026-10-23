import { NextResponse } from "next/server";

export async function GET(request) {
    return NextResponse.json( [
        {
            id: 1,
            name: "John Doe",
            email: "john@abc.com"
        },
        {
            id: 2,
            name: "Jane Doe",
            email: "jane@abc.com"
        }
    ] );
}