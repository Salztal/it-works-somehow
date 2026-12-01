import {expect,test} from 'vitest';
import {parseBook,parseBooks,validateTitle} from './domain';
test('書籍境界：正常、欠損、null、ID、配列',()=>{
 expect(parseBook({id:1,title:'海'})).toEqual({id:1,title:'海'});
 for(const value of [null,{id:1},{id:'1',title:'海'},{id:0,title:'海'}])expect(()=>parseBook(value)).toThrow();
 expect(()=>parseBooks({})).toThrow();expect(parseBooks([])).toEqual([]);
});
test('書名の境界はtrim後1〜80',()=>{expect(validateTitle('  ')).toBe('書名を入力してください');expect(validateTitle('海')).toBeNull();expect(validateTitle('a'.repeat(80))).toBeNull();expect(validateTitle('a'.repeat(81))).toBe('80文字以内です');});
