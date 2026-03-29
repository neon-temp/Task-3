const readline = require('readline');
const fs = require('fs');


const myBlogFile = "myBlogPosts.json";

const getMyPosts = () => {
  try {
    if (fs.existsSync(myBlogFile)) {
      const data = fs.readFileSync(myBlogFile, "utf-8");
      return JSON.parse(data || "[]");
    }
  } catch (err) {
    console.error("Error reading blog posts:", err);
  }
  return [];
};

const saveMyPosts = (posts) => {
    fs.writeFileSync(myBlogFile, JSON.stringify(posts, null, 2), "utf-8");
};

let blogPosts = getMyPosts();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const userOptions = (option) => {
  switch (option) {
    case "1":
      createBlogPost();
      break;
    case "2":
      viewBlogPosts();
      break;

    case "3":
      editBlogPosts();
      break;
    case "4":
      deleteBlogPosts();
      break;
    case "5":
      console.log("Exiting...");
      rl.close();
      break;
    default:
      console.log("Invalid option. Please try again.");
      blogMenu();
  }
};

const blogMenu = () => {
  console.log(`
Welcome to the Blog Management System!
Please choose an option:
1. Create a new blog post
2. View blog posts
3. Edit blog posts
4. Delete blog posts
5. Exit

        `);
  rl.question(
    "Choose an option fron the list of options above (1-5): ",
    (option) => {
      userOptions(option);
    },
  );
};

const createBlogPost = () => {
  rl.question("Enter the title of your blog post: ", (title) => {
    rl.question("Enter the content of your blog post: ", (content) => {
      const createdAt = new Date().toLocaleString();
      blogPosts.push({ title, content, createdAt });
      saveMyPosts(blogPosts);
      console.log("Blog post created successfully!");
      blogMenu();
    });
  });
};

const viewBlogPosts = () => {
  blogPosts = getMyPosts();
  console.log("\nMy Blog Posts:");
  if (blogPosts.length === 0) {
    console.log(
      "\nAlert: No blog posts found. Please create a new blog post to access it here.",
    );
  } else {
    blogPosts.forEach(({ title, content, createdAt }, index) => {
      console.log(`\nPost ${index + 1}:`);
      console.log(`Title: ${title}`);
      console.log(`Content: ${content}`);
      console.log(`Created At: ${createdAt}`);
    });
  }
  blogMenu();
};

const editBlogPosts = () => {
  if (blogPosts.length === 0) {
    console.log(
      "\nAlert: No blog posts found. Please create a new blog post to edit it here.",
    );
    return blogMenu();
  }

  rl.question(
    "Enter the number of the blog post you want to edit: ",
    (number) => {
      const index = parseInt(number, 10) - 1;
      // just converts the number to an integer and subtract 1 to get the correct index in the array
      if (isNaN(index)) {
        console.log("\nInvalid input. Please enter a valid number.");
        return editBlogPosts();
      }

      if (index >= 0 && index < blogPosts.length) {
        const post = blogPosts[index];
        console.log(`\nEditing Post ${index + 1}:`);
        console.log(`Current Title: ${post.title}`);
        console.log(`Current Content: ${post.content}`);

        rl.question(
          "Enter the new title (leave blank to keep current): ",
          (newTitle) => {
            rl.question(
              "Enter the new content (leave blank to keep current): ",
              (newContent) => {
                blogPosts[index] = {
                  ...post,
                  title: newTitle || post.title,
                  content: newContent || post.content,
                };
                saveMyPosts(blogPosts);
                console.log("Blog post updated successfully!");
                blogMenu();
              },
            );
          },
        );
      } else {
        console.log(
          "\nAlert: Blog post not found. Please enter a valid number.",
        );
        blogMenu();
      }
    },
  );
};

const deleteBlogPosts = () => {
  if (blogPosts.length === 0) {
    console.log(
      "\nAlert:  No blog posts found. Please create a new blog post to delete it here.",
    );
    return blogMenu();
  }

  rl.question(
    "Enter the number of the blog post you want to delete: ",
    (number) => {
      const index = parseInt(number, 10) - 1;
      if (isNaN(index)) {
        console.log("\nInvalid input. Please enter a valid number.");
        return editBlogPosts();
      }
      if (index >= 0 && index < blogPosts.length) {
        blogPosts.splice(index, 1);
        saveMyPosts(blogPosts);
        console.log("Blog post deleted successfully!");
      } else {
        console.log(
          "\nAlert: Blog post not found. Please enter a valid number.",
        );
      }
      blogMenu();
    },
  );
};

blogMenu();