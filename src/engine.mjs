const BASE=["build","unit-tests","integration-tests","authorization","input-validation","secret-scan","dependency-scan","health-check","observability","configuration"];
const EXTRA={"database":["migrations","backup-restore","data-integrity"],"publicApi":["rate-limits","transport-security"],"backgroundJobs":["retry-idempotency","dead-letter-recovery"],"production":["rollback","deployment-smoke","load-test"]};
function plan(profile){
 if(!profile||typeof profile!=="object"||Array.isArray(profile))throw Error("Profile must be an object");
 const gates=[...BASE];for(const [flag,checks] of Object.entries(EXTRA)){if(typeof profile[flag]!=="boolean")throw Error("Explicit boolean required: "+flag);if(profile[flag])gates.push(...checks);}return gates;
}
function assess(profile,records){
 const required=plan(profile);if(!Array.isArray(records))throw Error("Records must be an array");const seen=new Map();
 for(const r of records){if(!r||!required.includes(r.id))throw Error("Unknown evidence gate");if(seen.has(r.id))throw Error("Duplicate evidence gate");if(!["pass","fail","not-run"].includes(r.status))throw Error("Invalid status");if(r.status!=="not-run"&&(!Number.isInteger(r.exitCode)||["command","artifact","revision","environment"].some(k=>typeof r[k]!=="string"||!r[k].trim())))throw Error("Missing execution metadata");if(r.status==="pass"&&r.exitCode!==0)throw Error("Passing result must exit 0");seen.set(r.id,r);}
 const results=required.map(id=>({id,status:seen.get(id)?.status??"not-run"}));return {status:results.every(r=>r.status==="pass")?"EVIDENCE_DECLARED_COMPLETE":"BLOCKED",required:results,scope:"Validates declared metadata only; does not execute tests, authenticate artifacts, or certify production readiness."};
}
function auditDocker(text){
 if(typeof text!=="string"||text.length>2e6)throw Error("Invalid input");
 const lines=text.replace(/\\\r?\n/g," ").split(/\r?\n/),issues=[];let lastUser=null,fromCount=0;
 for(let i=0;i<lines.length;i++){const line=lines[i].trim();if(!line||line.startsWith("#"))continue;const add=code=>issues.push({code,line:i+1});if(/^FROM\s+/i.test(line)){fromCount++;lastUser=null;const m=line.match(/^FROM\s+(?:--platform=\S+\s+)?(\S+)/i);if(m&&!m[1].includes("@sha256:")&&(!m[1].split("/").at(-1).includes(":")||/:latest$/i.test(m[1])))add("UNPINNED_BASE_REVIEW");}if(/^USER\s+/i.test(line))lastUser=line.split(/\s+/)[1];if(/^(?:ARG|ENV)\s+[\w ]*(?:PASSWORD|SECRET|TOKEN|API_KEY)\s*=/i.test(line))add("SECRET_BUILD_CONFIG_REVIEW");if(/^RUN\b.*(?:curl|wget).*\|\s*(?:sh|bash)\b/i.test(line))add("REMOTE_SCRIPT_REVIEW");}
 if(!fromCount)issues.push({code:"MISSING_FROM",line:0});if(!lastUser||/^(?:root|0)(?::|$)/i.test(lastUser))issues.push({code:"FINAL_USER_REVIEW",line:0});return {issues,scope:"Conservative Dockerfile heuristics, not a parser or security certification."};
}
export {plan,assess,auditDocker};

function verifyArtifacts(profile,records,expected,checkArtifact){
 const base=assess(profile,records);
 if(!expected||typeof expected.revision!=="string"||!expected.revision.trim()||typeof expected.environment!=="string"||!expected.environment.trim())throw Error("Expected revision and environment required");
 if(typeof checkArtifact!=="function")throw Error("Artifact verifier required");
 const results=base.required.map(g=>{
  const r=records.find(x=>x.id===g.id);
  if(!r||r.status!=="pass")return {...g,artifactStatus:"NOT_VERIFIED"};
  const failures=[];
  if(r.revision!==expected.revision)failures.push("REVISION_MISMATCH");
  if(r.environment!==expected.environment)failures.push("ENVIRONMENT_MISMATCH");
  if(typeof r.sha256!=="string"||!/^[a-f0-9]{64}$/i.test(r.sha256))failures.push("INVALID_DIGEST");
  if(!failures.length){
   let match=false;
   try{match=checkArtifact(r.artifact,r.sha256.toLowerCase())===true;}catch{}
   if(!match)failures.push("ARTIFACT_UNAVAILABLE_OR_CHANGED");
  }
  return {...g,artifactStatus:failures.length?"FAILED":"MATCHED",failures};
 });
 return {status:results.every(r=>r.status==="pass"&&r.artifactStatus==="MATCHED")?"ARTIFACTS_MATCH_DECLARATIONS":"BLOCKED",required:results,scope:"Local artifact hashes and declared revision/environment matched. Does not prove test execution, coverage, authenticity, security or release readiness."};
}
export {verifyArtifacts};
