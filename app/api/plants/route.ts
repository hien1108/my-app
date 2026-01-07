// // app/api/plants/route.ts
// import { NextRequest, NextResponse } from 'next/server';

// export async function GET(request: NextRequest) {
//     const page = request.nextUrl.searchParams.get('page') || '1';
//     const limit = request.nextUrl.searchParams.get('limit') || '6';

//     // Đọc cookie auth-access-token mà bạn đã lưu khi login
//     const accessToken = request.cookies.get('auth-access-token')?.value;

//     if (!accessToken) {
//         return NextResponse.json(
//             { message: 'Chưa đăng nhập hoặc token hết hạn' },
//             { status: 401 }
//         );
//     }

//     try {
//         const response = await fetch(
//             `http://160.30.113.74:3000/api/v1/plants?page=${page}&limit=${limit}`,
//             {
//                 method: 'GET',
//                 headers: {
//                     'Authorization': `Bearer ${accessToken}`, // ← Quan trọng nhất: gửi Bearer token
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json',
//                 },
//                 cache: 'no-store',
//             }
//         );

//         const data = await response.json();
//         console.log('[DEBUG] External API Response Status:', response.status);
//         console.log('[DEBUG] External API Response Data:', data);

//         // Nếu backend trả 401 → token hết hạn hoặc sai
//         if (response.status === 401) {
//             return NextResponse.json({ message: 'Token hết hạn, vui lòng đăng nhập lại' }, { status: 401 });
//         }

//         if (!response.ok) {
//             return NextResponse.json(data, { status: response.status });
//         }

//         return NextResponse.json(data);
//     } catch (error) {
//         console.error('Proxy error:', error);
//         return NextResponse.json(
//             { message: 'Không thể kết nối đến server cây trồng' },
//             { status: 500 }
//         );
//     }
// }