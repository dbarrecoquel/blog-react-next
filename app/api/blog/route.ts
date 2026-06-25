export async function GET() {
  const res = await fetch('https://api.vercel.app/blog')
  const data = await res.json()
  console.log(Array.isArray(data), data.length);
  return Response.json(data)
}