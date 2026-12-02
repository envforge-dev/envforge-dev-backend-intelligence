import {readFileSync} from "node:fs";
import {plan,assess,auditDocker,verifyArtifacts} from "./src/engine.mjs";
import {artifactVerifier} from "./src/artifacts.mjs";
try {
 const [cmd,file,evidence,directory,revision,environment]=process.argv.slice(2);
 const read=p=>JSON.parse(readFileSync(p,"utf8"));
 const out=cmd==="plan"?plan(read(file)):cmd==="assess"?assess(read(file),read(evidence)):cmd==="verify-artifacts"?verifyArtifacts(read(file),read(evidence),{revision,environment},artifactVerifier(directory)):cmd==="docker-audit"?auditDocker(readFileSync(file,"utf8")):null;
 if(!out)throw Error("Usage: node backend.mjs plan profile.json | assess profile.json evidence.json | verify-artifacts profile.json evidence.json artifact-directory revision environment | docker-audit Dockerfile");
 console.log(JSON.stringify(out,null,2));
 if(out.status==="BLOCKED"||out.issues?.length)process.exitCode=1;
}catch(e){console.error(e.message);process.exitCode=2;}
