package example;
import java.net.URI;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

/** 架空データ・メモリ保存。認証なし。ループバックだけで学習するサンプル。 */
@RestController
@RequestMapping("/api/books")
public class BookController {
 public record Book(long id, String title) {}
 public record Input(@NotBlank @Size(max=80) String title) {
  public Input { title = title == null ? null : title.trim(); }
 }
 private final Map<Long, Book> books = new LinkedHashMap<>();
 private long nextId = 2;
 public BookController() { books.put(1L, new Book(1, "海")); }
 @GetMapping
 public synchronized List<Book> list() { return List.copyOf(books.values()); }
 @GetMapping("/{id}")
 public synchronized Book get(@PathVariable long id) {
  Book book=books.get(id);
  if(book==null)throw new ResponseStatusException(HttpStatus.NOT_FOUND);
  return book;
 }
 @PostMapping
 public synchronized ResponseEntity<Book> create(@Valid @RequestBody Input input) {
  Book book=new Book(nextId++,input.title());books.put(book.id(),book);
  return ResponseEntity.created(URI.create("/api/books/"+book.id())).body(book);
 }
 @PutMapping("/{id}")
 public synchronized Book replace(@PathVariable long id,@Valid @RequestBody Input input) {
  get(id);Book book=new Book(id,input.title());books.put(id,book);return book;
 }
 @DeleteMapping("/{id}")
 @ResponseStatus(HttpStatus.NO_CONTENT)
 public synchronized void delete(@PathVariable long id) { get(id);books.remove(id); }
}
