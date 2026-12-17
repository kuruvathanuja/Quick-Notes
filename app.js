async function api(method, url, body) {
  const options = {
    method: method,
    headers: {}
  };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);

    return {
      ok: response.ok,
      status: response.status,
      data: data
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      data: {
        error: "Cannot reach the server. Is it running?"
      }
    };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") {
    return data.error;
  }

  if (data && data.errors && typeof data.errors === "object") {
    return Object.values(data.errors).join(" ");
  }

  return "Something went wrong. Please try again.";
}

const form = document.getElementById("note-form");
const textBox = document.getElementById("note-text");
const saveButton = document.getElementById("save");
const message = document.getElementById("message");
const list = document.getElementById("notes");
const empty = document.getElementById("empty");

function showMessage(text, isError) {
  message.textContent = text;
  message.className = isError ? "error" : "muted";
}

function renderNotes(notes) {
  list.replaceChildren();

  empty.hidden = notes.length > 0;

  for (const note of notes) {
    const li = document.createElement("li");
    li.textContent = note.text;

    const small = document.createElement("small");
    small.textContent = note.created_at;

    li.appendChild(small);
    list.appendChild(li);
  }
}

async function loadNotes() {
  const result = await api("GET", "/notes");

  if (result.ok) {
    renderNotes(result.data);
  } else {
    showMessage(errorText(result.data), true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  saveButton.disabled = true;

  const result = await api("POST", "/notes", {
    text: textBox.value
  });

  if (result.ok) {
    textBox.value = "";
    showMessage("Saved", false);
    await loadNotes();
  } else {
    showMessage(errorText(result.data), true);
  }

  saveButton.disabled = false;
});

loadNotes();