package example;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
class ApiErrors {
 @ExceptionHandler(MethodArgumentNotValidException.class)
 ResponseEntity<Map<String,Object>> invalid(MethodArgumentNotValidException error) {
  Map<String,String> fields=new LinkedHashMap<>();
  error.getBindingResult().getFieldErrors().forEach(e->fields.put(e.getField(),"書名は空白以外の1〜80文字で入力してください"));
  return ResponseEntity.badRequest().body(Map.of("code","VALIDATION","fieldErrors",fields));
 }
}
