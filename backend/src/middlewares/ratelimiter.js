import ratelimit from "../config/upstash.js";

const ratelimiter = async (req,res,next)=>{


try {

    const { success } = await ratelimit.limit("my limit key");
        // const { success } = await ratelimit.limit(userid); if user is authenticated need to pass the user id


    if(!success){
        return res.status(429).json({message:"Too many requests, please try again later"});
        console.log("too many requests, please try again later");
    }

    next();
    
} catch (error) {
    console.error("Error in rate limiter middleware",error);
    res.status(500).json({message:"Internal Server Error"});
    next(error);
}


}
export default ratelimiter;