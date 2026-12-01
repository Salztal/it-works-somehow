export type Book={id:number;title:string};
export function parseBook(value:unknown):Book{
 if(typeof value!=='object'||value===null||!('id' in value)||typeof value.id!=='number'||!Number.isSafeInteger(value.id)||value.id<=0||!('title' in value)||typeof value.title!=='string')throw Error('書籍の形式が不正');
 return {id:value.id,title:value.title};
}
export function parseBooks(value:unknown):Book[]{if(!Array.isArray(value))throw Error('書籍一覧の形式が不正');return value.map(parseBook);}
export function validateTitle(title:string):string|null{
 if(title.trim().length===0)return '書名を入力してください';
 if(title.trim().length>80)return '80文字以内です';
 return null;
}
