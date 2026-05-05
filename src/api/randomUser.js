
export const fetchUser = async(page,limit) =>{
    try {
    
    const rawdata = await fetch(`https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=${limit}`);
    const data = await rawdata.json();
    const users = data.data.data;
    console.log(users)
    return users;
    } catch (error) {
        return new Error("Failed to fetch",error.message);
    }
}