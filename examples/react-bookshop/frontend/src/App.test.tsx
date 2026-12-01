import {afterEach,expect,test,vi} from 'vitest';
import {cleanup,render,screen,fireEvent,waitFor} from '@testing-library/react';
import {BookApp} from './App';
import {api} from './api';
afterEach(()=>{cleanup();vi.restoreAllMocks();});
test('一覧、空入力、作成後再取得、更新、削除',async()=>{
 const list=vi.spyOn(api,'list').mockResolvedValue([{id:1,title:'海'}]);
 const create=vi.spyOn(api,'create').mockResolvedValue({id:2,title:'山'});
 const update=vi.spyOn(api,'update').mockResolvedValue({id:1,title:'川'});
 const remove=vi.spyOn(api,'remove').mockResolvedValue();
 render(<BookApp/>);await screen.findByText('海');
 fireEvent.click(screen.getByText('追加'));expect(await screen.findByRole('alert')).toHaveProperty('textContent','書名を入力してください');expect(create).not.toHaveBeenCalled();
 list.mockResolvedValue([{id:2,title:'山'}]);fireEvent.change(screen.getByLabelText('書名'),{target:{value:'山'}});fireEvent.click(screen.getByText('追加'));await screen.findByText('山');expect(create).toHaveBeenCalledWith('山');
 fireEvent.click(screen.getByText('編集'));fireEvent.change(screen.getByLabelText('書名'),{target:{value:'川'}});list.mockResolvedValue([{id:2,title:'川'}]);fireEvent.click(screen.getByText('変更を保存'));await screen.findByText('川');expect(update).toHaveBeenCalledWith(2,'川');
 list.mockResolvedValue([]);fireEvent.click(screen.getByText('削除'));await screen.findByText('書籍は0件です');expect(remove).toHaveBeenCalledWith(2);
});
test('失敗は0件と区別し、再取得で回復',async()=>{vi.spyOn(api,'list').mockRejectedValueOnce(Error('HTTP 500')).mockResolvedValue([]);render(<BookApp/>);expect((await screen.findByRole('alert')).textContent).toContain('HTTP 500');expect(screen.queryByText('書籍は0件です')).toBeNull();fireEvent.click(screen.getByText('一覧を再取得'));await waitFor(()=>expect(screen.queryByRole('alert')).toBeNull());await screen.findByText('書籍は0件です');});
