import { createContext, useState } from "react";


export const SongContext = createContext()

export const SongContextprovider = ({children}) => {
    const [song, setSong] = useState({
        "url": "https://ik.imagekit.io/srvshah/cohort-2/moodify/songs/Mehram__320_Kbps__-_www.DownloadMing4.Com_kkGN8pMqv.mp3",
        "posterUrl": "https://ik.imagekit.io/srvshah/cohort-2/moodify/posters/Mehram__320_Kbps__-_www.DownloadMing4.Com_xaMd1MKOP.jpeg",
        "title": "Mehram (320 Kbps) - www.DownloadMing4.Com",
        "mood": "sad",
    })

    const [loading, setLoading] = useState(false)

    return(
        <SongContext.Provider 
        value={ {song, setSong, loading, setLoading} }>
            {children}
        </SongContext.Provider>
    )
}