import {realpathSync,statSync,readFileSync} from "node:fs";
import {resolve,relative,isAbsolute,sep} from "node:path";
import {createHash} from "node:crypto";

export function artifactVerifier(directory){
 const root=realpathSync(directory);
 if(!statSync(root).isDirectory())throw Error("Artifact root must be a directory");
 return (name,digest)=>{
  try{
   if(typeof name!=="string"||!name||isAbsolute(name)||name.includes("\\")||name.includes("\0")||name.split("/").some(x=>x===".."||x==="."||!x))return false;
   if(!/^[a-f0-9]{64}$/.test(digest))return false;
   const target=realpathSync(resolve(root,name)),rel=relative(root,target);
   if(!rel||rel===".."||rel.startsWith(".."+sep)||isAbsolute(rel))return false;
   const info=statSync(target);
   if(!info.isFile()||info.size>20*1024*1024||info.size===0)return false;
   return createHash("sha256").update(readFileSync(target)).digest("hex")===digest;
  }catch{return false;}
 };
}
