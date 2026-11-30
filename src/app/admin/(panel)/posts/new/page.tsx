import { PageHeader } from "../../ui";
import PostForm from "../PostForm";

export default function NewPost() {
  return (
    <>
      <PageHeader title="New Post" subtitle="Share an update from church life." />
      <PostForm />
    </>
  );
}
