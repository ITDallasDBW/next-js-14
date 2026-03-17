// import React from 'react'

async function Page({ params }) {
      const { id } = await params
      console.log(id)

  return <div>This is Post: {id}</div>;
}

export default Page;

// async function Page({ params }) {
//   // asynchronous access of `params.id`.
//   const { id } = await params
//   return <p>ID: {id}</p>
// }