import { NextResponse } from 'next/server'


export async function GET() {
  return (
    NextResponse.json([
        {id : 1, 'name' : 'みやたにえん'},
        {id : 2, 'name' : 'みやたにえん2'},
        {id : 3, 'name' : 'みやたにえん3'},
    ])    
  )
}
