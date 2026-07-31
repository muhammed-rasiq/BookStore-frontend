import {serverURL} from './serverURL';
import commonAPI from './commonAPI';

// function to call API endpoints
// 1 register user 

export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}

//2 login user 

export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

//  3 google login user
export const GoogleloginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

// addBook
export const addBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

// get home book
export const  HomeBookAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/homeBooks`,{},{})
}

// get all Book
// export const  GetBookAPI = async(reqHeader)=>{
//     return await commonAPI('GET',`${serverURL}/api/getBook?search=${searchKey}`,{},reqHeader)
// }

export const GetBookAPI = async (searchKey = '', reqHeader) => {
  return await commonAPI('GET', `${serverURL}/api/getBook?search=${searchKey}`, {}, reqHeader);
};


// view a particular book
export const getABookAPI = async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBooks/${id}`,{},reqHeader)
}

// get all admin book
export const GetBookAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/admin-books`,{},reqHeader)
}

//9 Get user
export const GetUserAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getUser`,{},reqHeader)
}
// add job - admin side
export const AddJobAdminAPI = async (reqBody, reqHeader) => {
  return await commonAPI('POST',`${serverURL}/api/addjob`,reqBody,reqHeader);
};

// get jobs
export const AllJobsAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/alljobs`,{},reqHeader)
}

// delete all jobs
export const DeleteJobsAdminAPI = async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deletejob/${id}`,{},reqHeader)
}

// update admin
export const UpdateAdminAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateAdmin`,reqBody,reqHeader)
}

// make payment api
export const MakePaymentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makepayment`,reqBody,reqHeader)
}

