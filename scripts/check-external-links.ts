export {};
const urls=["https://docs.sillytavern.app/extensions/regex/","https://docs.sillytavern.app/usage/prompts/reasoning/","https://docs.sillytavern.app/usage/st-script/"];
const errors:string[]=[];
for(const url of urls){try{const response=await fetch(url,{method:"GET",redirect:"follow",signal:AbortSignal.timeout(15_000),headers:{"user-agent":"regex-tutorial-link-check/1.0"}});if(!response.ok)errors.push(`${url} -> ${response.status}`)}catch(error){errors.push(`${url} -> ${error instanceof Error?error.message:String(error)}`)}}
if(errors.length){console.error(errors.join("\n"));process.exitCode=1}else console.log(`External link check passed: ${urls.length} official documentation URLs.`);
