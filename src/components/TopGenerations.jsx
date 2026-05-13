import React from 'react';
import TopCard from './TopCard';

const TopGenerations = async() => {

      const res=await fetch('http://localhost:3000/data.json');
        const photos=await res.json();
        const topPhotos=photos.slice(0,8)
        // console.log(topPhotos)
    
    return (
        <div>
            <h1>top Generations</h1>
            <div className='grid grid-cols-3 gap-4'>
                {
                    topPhotos.map((photo,index)=><TopCard key={index} photo={photo}></TopCard>)
                }
            </div>
            9
        </div>
    );
};

export default TopGenerations;