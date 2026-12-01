import type {Question} from '../test-design/types.ts';
export type Example={file:string;kind:'実行可能'|'組込用抜粋'|'意図した失敗'|'合成記録'|'設計例';environment:string;code:string;expected:string;why:string};
export type Section={title:string;paragraphs:string[];example?:Example;table?:{headers:string[];rows:string[][]}};
export type Investigation={situation:string;initial:string;candidates:string[];request:string;evidence:string;conclusion:string;fix:string;verify:string;variation:string};
export type Depth={sections:Section[];questions?:Question[];references?:string[];lab?:{path:string;steps:string;observe:string;limit:string};investigation?:Investigation};
export const question=(text:string,correct:number,...options:[string,string][]):Question=>({question:text,correct,choices:options.map(x=>x[0]),explanations:options.map(x=>x[1])});
export const example=(file:string,kind:Example['kind'],environment:string,code:string,expected:string,why:string):Example=>({file,kind,environment,code,expected,why});
