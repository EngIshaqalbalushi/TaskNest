package com.todo.controller;

import com.todo.model.Todo;
import com.todo.repository.TodoRepository;
import com.todo.service.PdfExportService;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "*")
public class TodoController {

    private final TodoRepository todoRepository;
    private final PdfExportService pdfExportService;

    public TodoController(TodoRepository todoRepository, PdfExportService pdfExportService) {
        this.todoRepository = todoRepository;
        this.pdfExportService = pdfExportService;
    }

    @GetMapping
    public List<Todo> getAllTodos() {
        return todoRepository.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping
    public Todo createTodo(@Valid @RequestBody Todo todo) {
        if (todo.getStatus() == null || todo.getStatus().isBlank()) {
            todo.setStatus("NOT_DONE");
        }
        return todoRepository.save(todo);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Todo> getTodo(@PathVariable Long id) {
        return todoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(@PathVariable Long id, @Valid @RequestBody Todo todoDetails) {
        return todoRepository.findById(id)
                .map(todo -> {
                    todo.setTitle(todoDetails.getTitle());
                    todo.setDescription(todoDetails.getDescription());
                    todo.setStatus(todoDetails.getStatus());
                    return ResponseEntity.ok(todoRepository.save(todo));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<Todo> toggleTodo(@PathVariable Long id) {
        return todoRepository.findById(id)
                .map(todo -> {
                    switch (todo.getStatus()) {
                        case "NOT_DONE" -> todo.setStatus("IN_PROCESS");
                        case "IN_PROCESS" -> todo.setStatus("DONE");
                        case "DONE" -> todo.setStatus("NOT_DONE");
                    }
                    return ResponseEntity.ok(todoRepository.save(todo));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        if (todoRepository.existsById(id)) {
            todoRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/export/pdf")
    public ResponseEntity<byte[]> exportPdf() {
        List<Todo> todos = todoRepository.findAllByOrderByCreatedAtDesc();
        byte[] pdfBytes = pdfExportService.generateTodoPdf(todos);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=todos.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }
}
