import React from "react"
const BannerContext = React.createContext(null)
export default function Banner({children,type})
{
    
    return (<BannerContext.Provider value={type}>
    <div className={`banner ${type}`} >
    {children}
    </div>
    </BannerContext.Provider>)
}
export {BannerContext}