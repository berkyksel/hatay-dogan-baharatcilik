import { AdminHeader } from "@/components/admin/admin-header";
import { GalleryManager } from "@/components/admin/gallery-manager";
import { LoginForm } from "@/components/admin/login-form";
import { isAdmin } from "@/lib/auth";
import { getGallery, HOME_PHOTO_COUNT } from "@/lib/gallery";

export default async function AdminPage() {
  if (!(await isAdmin())) return <LoginForm />;

  return (
    <>
      <AdminHeader active="/admin" />
      <GalleryManager photos={await getGallery()} homeCount={HOME_PHOTO_COUNT} />
    </>
  );
}
