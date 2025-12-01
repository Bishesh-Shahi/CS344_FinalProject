import { useMutation } from "@tanstack/react-query";
import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/contact")({
  component: ContactRoute,
});

// Contact Route: Displays a contact form.
// Uses TanStack Mutation to handle form submission.
function ContactRoute() {
  const mutation = useMutation({
    mutationFn: function (e) {
      e.preventDefault();
      const formData = new FormData(e.target);
      return fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
    },
  });

  if (mutation.isSuccess) {
    return <h2>Submitted!</h2>;
  }

  return (
    <div className="contact">
      <h2>Contact</h2>
      {mutation.isError ? <h3>Error submitting form</h3> : null}
      <form onSubmit={mutation.mutate}>
        <input name="name" placeholder="Name" />
        <input type="email" name="email" placeholder="Email" />
        <textarea placeholder="Message" name="message"></textarea>
        <button>Submit</button>
      </form>
    </div>
  );
}
