import TopCard from '@/components/TopCard';
import React from 'react';

const AllPhotopage = async () => {
    const res=await fetch('http://localhost:3000/data.json')
    const allphotos= await res.json()
    console.log(allphotos)
    return (
        <div>
            <h1>all photos</h1>
            <div className='grid grid-cols-3 gap-2
            '>
                {
                    allphotos.map((photo,index)=><TopCard key={index} photo={photo}></TopCard>)
                }
            </div>
        </div>
    );
};

export default AllPhotopage;