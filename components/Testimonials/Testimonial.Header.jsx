import { ImQuotesLeft } from "react-icons/im";
export default function TestimonialHeader({ children }) {
   return (<div className="content">
      <ImQuotesLeft size={43.63} color={"#FFFFFF40"}/>
      <p>{children}</p>
   </div>)
}
