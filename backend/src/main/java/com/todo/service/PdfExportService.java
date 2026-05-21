package com.todo.service;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import com.todo.model.Todo;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class PdfExportService {

    public byte[] generateTodoPdf(List<Todo> todos) {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);

        PdfWriter.getInstance(document, baos);
        document.open();

        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 24, Color.decode("#4B2E2B"));
        Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12, Color.WHITE);
        Font cellFont = FontFactory.getFont(FontFactory.HELVETICA, 10, Color.DARK_GRAY);

        Paragraph title = new Paragraph("My Todo List", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        title.setSpacingAfter(20);
        document.add(title);

        Paragraph subtitle = new Paragraph("Generated on " +
                java.time.LocalDate.now().format(DateTimeFormatter.ofPattern("MMMM dd, yyyy")),
                FontFactory.getFont(FontFactory.HELVETICA, 10, Color.LIGHT_GRAY));
        subtitle.setAlignment(Element.ALIGN_CENTER);
        subtitle.setSpacingAfter(30);
        document.add(subtitle);

        PdfPTable table = new PdfPTable(4);
        table.setWidthPercentage(100);
        table.setWidths(new float[]{0.5f, 3f, 2f, 1f});
        table.setSpacingBefore(10);

        Color primaryColor = Color.decode("#C08552");

        String[] headers = {"#", "Title", "Description", "Status"};
        for (String h : headers) {
            PdfPCell cell = new PdfPCell(new Phrase(h, headerFont));
            cell.setBackgroundColor(primaryColor);
            cell.setPadding(10);
            cell.setHorizontalAlignment(Element.ALIGN_CENTER);
            cell.setBorderColor(Color.WHITE);
            table.addCell(cell);
        }

        Color lightBg = Color.decode("#FFF8F0");
        Color whiteBg = Color.WHITE;

        for (int i = 0; i < todos.size(); i++) {
            Todo todo = todos.get(i);
            Color rowColor = i % 2 == 0 ? lightBg : whiteBg;

            PdfPCell numCell = new PdfPCell(new Phrase(String.valueOf(i + 1), cellFont));
            numCell.setBackgroundColor(rowColor);
            numCell.setPadding(8);
            numCell.setHorizontalAlignment(Element.ALIGN_CENTER);
            table.addCell(numCell);

            PdfPCell titleCell = new PdfPCell(new Phrase(todo.getTitle(), cellFont));
            titleCell.setBackgroundColor(rowColor);
            titleCell.setPadding(8);
            table.addCell(titleCell);

            String desc = todo.getDescription() != null ? todo.getDescription() : "-";
            PdfPCell descCell = new PdfPCell(new Phrase(desc, cellFont));
            descCell.setBackgroundColor(rowColor);
            descCell.setPadding(8);
            table.addCell(descCell);

            String status = switch (todo.getStatus()) {
                case "DONE" -> "Done";
                case "IN_PROCESS" -> "In Process";
                default -> "Not Done";
            };
            Color statusColor = switch (todo.getStatus()) {
                case "DONE" -> Color.decode("#4B2E2B");
                case "IN_PROCESS" -> Color.decode("#C08552");
                default -> Color.decode("#8C5A3C");
            };
            Font statusFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, statusColor);
            PdfPCell statusCell = new PdfPCell(new Phrase(status, statusFont));
            statusCell.setBackgroundColor(rowColor);
            statusCell.setPadding(8);
            statusCell.setHorizontalAlignment(Element.ALIGN_CENTER);
            table.addCell(statusCell);
        }

        document.add(table);

        long doneCount = todos.stream().filter(t -> "DONE".equals(t.getStatus())).count();
        long inProcessCount = todos.stream().filter(t -> "IN_PROCESS".equals(t.getStatus())).count();
        long notDoneCount = todos.stream().filter(t -> "NOT_DONE".equals(t.getStatus())).count();

        Paragraph summary = new Paragraph();
        summary.setSpacingBefore(20);
        summary.add(new Chunk("Summary: ", FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12, primaryColor)));
        summary.add(new Chunk(todos.size() + " total  |  ", FontFactory.getFont(FontFactory.HELVETICA, 11, Color.DARK_GRAY)));
        summary.add(new Chunk(doneCount + " done  ", FontFactory.getFont(FontFactory.HELVETICA, 11, Color.decode("#4B2E2B"))));
        summary.add(new Chunk("|  " + inProcessCount + " in process  ", FontFactory.getFont(FontFactory.HELVETICA, 11, Color.decode("#C08552"))));
        summary.add(new Chunk("|  " + notDoneCount + " not done", FontFactory.getFont(FontFactory.HELVETICA, 11, Color.decode("#8C5A3C"))));
        document.add(summary);

        document.close();
        return baos.toByteArray();
    }
}
