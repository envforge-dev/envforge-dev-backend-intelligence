import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,writeFileSync,rmSync,symlinkSync,mkdirSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {createHash} from "node:crypto";
import {verifyArtifacts,plan} from "../src/engine.mjs";
import {artifactVerifier} from "../src/artifacts.mjs";
const P={"database":false,"publicApi":false,"backgroundJobs":false,"production":false},D="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",expected={"revision":"fixture-revision","environment":"isolated-test"};
const recs=plan(P).map(id=>({id,status:"pass",exitCode:0,command:"fixture",artifact:id+".txt",revision:expected.revision,environment:expected.environment,sha256:D}));
test("complete matching reports",()=>assert.ok((()=>verifyArtifacts(P,recs,expected,()=>true).status==="ARTIFACTS_MATCH_DECLARATIONS")()));
test("missing report blocks",()=>assert.ok((()=>verifyArtifacts(P,recs,expected,()=>false).status==="BLOCKED")()));
test("revision mismatch blocks",()=>assert.ok((()=>verifyArtifacts(P,recs,{...expected,revision:"other"},()=>true).status==="BLOCKED")()));
test("environment mismatch blocks",()=>assert.ok((()=>verifyArtifacts(P,recs,{...expected,environment:"other"},()=>true).status==="BLOCKED")()));
test("bad digest blocks",()=>assert.ok((()=>verifyArtifacts(P,recs.map(x=>({...x,sha256:"bad"})),expected,()=>true).status==="BLOCKED")()));
test("missing gate blocks",()=>assert.ok((()=>verifyArtifacts(P,recs.slice(1),expected,()=>true).status==="BLOCKED")()));
test("failed evidence blocks",()=>assert.ok((()=>verifyArtifacts(P,recs.map(x=>({...x,status:"fail",exitCode:1})),expected,()=>true).status==="BLOCKED")()));
test("actual hash, changed file, missing file and traversal",()=>{
 const top=mkdtempSync(join(tmpdir(),"bi-test-"));
 try{
  const dir=join(top,"reports");mkdirSync(dir);writeFileSync(join(dir,"run.log"),"synthetic fixture");
  const hash=createHash("sha256").update("synthetic fixture").digest("hex");
  const check=artifactVerifier(dir);
  assert.equal(check("run.log",hash),true);
  assert.equal(check("missing.log",hash),false);
  assert.equal(check("../outside.log",hash),false);
  writeFileSync(join(top,"outside.log"),"synthetic fixture");symlinkSync(join(top,"outside.log"),join(dir,"escape.log"));
  assert.equal(check("escape.log",hash),false);
  writeFileSync(join(dir,"run.log"),"changed");
  assert.equal(check("run.log",hash),false);
 }finally{rmSync(top,{recursive:true,force:true});}
});
