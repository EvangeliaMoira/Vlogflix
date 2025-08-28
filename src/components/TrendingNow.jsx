import React, { useRef } from "react";

import { MdOutlineChevronLeft, MdOutlineChevronRight } from "react-icons/md";

function TrendingNow(){

    const scrollRef = useRef();

    const scrollLeft = () => {
        scrollRef.current.scrollBy({
            left: -300,
            behavior: "smooth",
        });
    };

    const scrollRight = () => {
        scrollRef.current.scrollBy({
            left: 300,
            behavior: "smooth",
        });
    };

    //for now i created a dummy array of objects to represent trending vlogs later we will fetch this data from backend
const trendingVlogs = [
    {title:"Travel Vlog: Exploring Bali", views:"1.2M views",viewcount:1200000, time:"2 days ago",  image: "./vlogs/bali-vlog.png"},
    {title:"Food Vlog: Street Food Tour", views:"850K views",viewcount:850000, time:"1 week ago",image: "./vlogs/food-vlog.png"},
    {title:"Tech Vlog: Latest Gadgets 2024", views:"500K views",viewcount:500000, time:"3 days ago"},
    {title:"Fitness Vlog: Home Workouts", views:"300K views",viewcount:300000, time:"5 days ago"},
    {title:"Fitness Vlog: Home Workouts", views:"300K views",viewcount:300000, time:"5 days ago"},
    {title:"Fitness Vlog: Home Workouts", views:"300K views",viewcount:300000, time:"5 days ago"},
    {title:"Fitness Vlog: Home Workouts", views:"300K views",viewcount:300000, time:"5 days ago"},
];
   return (
        <div className="mt-12 relative">
            <h1 className="text-3xl font-bold mb-4 text-white">Trending Now</h1>

            
            <button
                onClick={scrollLeft}
                className="cursor-pointer absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 p-2 rounded-full backdrop-blur-lg text-white"
            >
                <MdOutlineChevronLeft />
                
            </button>
            <button
                onClick={scrollRight}
                className="cursor-pointer absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 p-2 rounded-full backdrop-blur-lg text-white"
            >
                 <MdOutlineChevronRight />
                
            </button>

            
            <div ref={scrollRef} className="overflow-x-hidden scrollbar-hide">
                <div className="flex space-x-4 pb-4">
                    {trendingVlogs
                        .sort((a, b) => b.viewcount - a.viewcount)
                        .map((vlog, index) => (
                            <div
                                key={index}
                                className="min-w-[250px] bg-white/10 p-4 rounded-lg backdrop-blur-lg border border-white/20 shadow-lg text-white flex-shrink-0"
                            >
                                <img
                                    src={vlog.image}
                                    alt={vlog.title}
                                    className="w-full h-40 object-cover rounded mb-2"
                                />
                                <h2 className="text-xl font-bold mb-1">{vlog.title}</h2>
                                <p className="text-sm text-gray-300">
                                    {vlog.views} • {vlog.time}
                                </p>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}


export default TrendingNow;