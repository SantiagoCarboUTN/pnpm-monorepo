import { getUsuarios } from "./repository.js";

 export async function findall(req,res){
  const users = await getUsuarios()
  if(!users){
    res.status(404)
  }
  res.json(users)
}