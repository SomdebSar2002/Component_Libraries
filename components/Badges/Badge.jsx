import React from 'react'
const BadgeContext = React.createContext(null)
export default function Badge({children,color,shape}){
    return (<BadgeContext.Provider value={color}>
    <div className={`badge ${shape}`} style={{backgroundColor:color.color,color:color.textcolor}}>
    {children}
    </div>
    </BadgeContext.Provider>)
}