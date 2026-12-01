const getTasks=async(req , res , next)=>{
    try{
        const tasks=[]

        return res.status(200).json({
            success:true,
            message:'Tasks fetched successfully',
            data:tasks
        })
    }
    catch(error){
        next(error)
    }
}


module.exports={getTasks}