import BASEURL from "./baseUrl";
import commonAPI from "./commonAPI";
export const addResumeAPI = async(resume)=>{
    return await commonAPI("POST",`${BASEURL}/all-resume`,resume)
}
/* addHistoryAPI -POST*/
export const addDownloadHistoryAPI=(resume)=>{
 return commonAPI("POST",`${BASEURL}/history`,resume)
}

// gethistory - get : called by history component when it page open in browser (useeffect)

export const getHistoryAPI= async ()=>{
    return await commonAPI("GET",`${BASEURL}/history`,{})
}
// Delete called by history when selte btn is clicked
export const deleteHistoryAPI= async (id)=>{
    return await commonAPI("GET",`${BASEURL}/history`,{id})
}

