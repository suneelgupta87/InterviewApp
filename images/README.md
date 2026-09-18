# Images Directory

This folder stores workflow diagrams, architecture charts, and reference screenshots used across interview questions and answers.

## How to use images in Answers:
1. Place or save your image files in this folder (e.g. `workflow-cqrs.png`, `aspnet-lifecycle.png`).
2. Reference them in your question answer using standard HTML:
   ```html
   <img src="images/workflow-cqrs.png" alt="CQRS Architecture Workflow" class="answer-img" />
   ```
   Or with a caption:
   ```html
   <figure>
     <img src="images/workflow-cqrs.png" alt="CQRS Architecture Workflow" class="answer-img" />
     <figcaption>Figure 1: CQRS and Event Sourcing Pattern Workflow</figcaption>
   </figure>
   ```

3. In the **Question Management Studio** (`manage.html`), you can use the **`🖼️ Image`** toolbar button or paste an image directly to insert it into your answer.
