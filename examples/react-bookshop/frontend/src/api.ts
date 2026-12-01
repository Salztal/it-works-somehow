import {parseBook,parseBooks,type Book} from './domain';
const base=import.meta.env.VITE_API_BASE??'/api';
async function request(path:string,init?:RequestInit){
 const response=await fetch(base+path,init);
 if(!response.ok)throw Error(`HTTP ${response.status}`);
 return response;
}
const json=(method:string,title:string):RequestInit=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});
export const api={
 async list(signal?:AbortSignal):Promise<Book[]>{return parseBooks(await (await request('/books',{signal})).json());},
 async create(title:string):Promise<Book>{return parseBook(await (await request('/books',json('POST',title))).json());},
 async update(id:number,title:string):Promise<Book>{return parseBook(await (await request(`/books/${id}`,json('PUT',title))).json());},
 async remove(id:number):Promise<void>{const r=await request(`/books/${id}`,{method:'DELETE'});if(r.status!==204)throw Error('契約外の削除応答');},
};
