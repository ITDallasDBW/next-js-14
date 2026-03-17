// import React from 'react'

async function Page({ params }) {
  const { name } = await params;
  console.log(name);
  
  return <div>This is post: {name}</div>;
}

export default Page;
