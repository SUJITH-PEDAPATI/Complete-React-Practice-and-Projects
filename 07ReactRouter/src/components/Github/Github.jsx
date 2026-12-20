import React, { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    // const [data,setData] = React.useState([])
    // useEffect(() => {
    //     fetch("https://api.github.com/users/SUJITH-PEDAPATI")
    //     .then((response) => response.json())
    //     .then((data) => {
    //         console.log(data);
    //         setData(data)
    //     },[])
    // })

    const data = useLoaderData()
    return (
        <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>Github Followers: {data.followers}
        <img src={data.avatar_url} width={300} alt="image" />
        </div>
    )
}

export default Github

export const githubInforLoader = async() => {
    const response = await fetch("https://api.github.com/users/SUJITH-PEDAPATI")
    return response.json()
}