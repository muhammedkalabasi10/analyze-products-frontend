import React from 'react'
import style from "./PageNotFound.module.css"

const PageNotFound = () => {
    return (
        <div id={style.wrapper}>
            <div id={style.parent}>
            <img src="https://i.imgur.com/A040Lxr.png" />
            <h2>Kayboldun Cihan</h2>
            <div id="info">
                <p>Yanlış sayfaya girdin Cihan...</p>
            </div>
            </div>
        </div >
    )
}

export default PageNotFound