package example;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.*;
import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment=SpringBootTest.WebEnvironment.RANDOM_PORT)
class BookHttpTest {
 @Autowired TestRestTemplate http;
 @Test void realHttpCrudAndValidation() {
  assertThat(http.getForEntity("/api/books",String.class).getStatusCode()).isEqualTo(HttpStatus.OK);
  var created=http.postForEntity("/api/books",Map.of("title","山"),BookController.Book.class);
  assertThat(created.getStatusCode()).isEqualTo(HttpStatus.CREATED);
  assertThat(created.getHeaders().getLocation()).isNotNull();
  long id=created.getBody().id();
  var updated=http.exchange("/api/books/"+id,HttpMethod.PUT,new HttpEntity<>(Map.of("title","川")),BookController.Book.class);
  assertThat(updated.getStatusCode()).isEqualTo(HttpStatus.OK);
  assertThat(updated.getBody().title()).isEqualTo("川");
  var deleted=http.exchange("/api/books/"+id,HttpMethod.DELETE,HttpEntity.EMPTY,String.class);
  assertThat(deleted.getStatusCode()).isEqualTo(HttpStatus.NO_CONTENT);
  assertThat(deleted.getBody()).isNull();
  assertThat(http.getForEntity("/api/books/"+id,String.class).getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
 }
 @Test void invalidInputCannotBypassBrowserValidation() {
  for(String title:ListValues.invalidTitles())assertThat(http.postForEntity("/api/books",Map.of("title",title),String.class).getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
  assertThat(http.postForEntity("/api/books",Map.of("title","a".repeat(80)),String.class).getStatusCode()).isEqualTo(HttpStatus.CREATED);
  assertThat(http.postForEntity("/api/books",Map.of(),String.class).getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
  assertThat(http.postForEntity("/api/books",Map.of("title",""),String.class).getBody()).contains("VALIDATION", "fieldErrors", "title");
 }
 static class ListValues { static String[] invalidTitles(){return new String[]{"", "   ", "a".repeat(81)};} }
}
