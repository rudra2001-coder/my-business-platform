"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "sonner"
import { Plus, Image, Megaphone, MessageSquare, FileText, Trash2, EyeOff, Eye } from "lucide-react"
import {
  createBanner, toggleBanner, deleteBanner,
  createAnnouncement, toggleAnnouncement, deleteAnnouncement,
  createTestimonial, deleteTestimonial,
  createPage, togglePage, deletePage,
} from "@/actions/storefront"
import type { Banner, Announcement, Testimonial, Page } from "@/types"

interface StorefrontClientProps {
  banners: Banner[]
  announcements: Announcement[]
  testimonials: Testimonial[]
  pages: Page[]
}

function AddBannerDialog() {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    const form = new FormData(e.currentTarget)
    const result = await createBanner(form)
    if (result.error) toast.error(result.error)
    else { toast.success("Banner created"); setOpen(false) }
    setSubmitting(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" />Add</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Banner</DialogTitle>
          <DialogDescription>Create a new hero banner</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" placeholder="Summer Sale" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="image_url">Image URL</Label>
            <Input id="image_url" name="image_url" placeholder="https://example.com/banner.jpg" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="link_url">Link URL</Label>
            <Input id="link_url" name="link_url" placeholder="/products" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="position">Position</Label>
              <Input id="position" name="position" defaultValue="hero" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sort_order">Sort Order</Label>
              <Input id="sort_order" name="sort_order" type="number" defaultValue="0" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={submitting}>{submitting ? "Creating..." : "Create Banner"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function AddAnnouncementDialog() {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    const form = new FormData(e.currentTarget)
    const result = await createAnnouncement(form)
    if (result.error) toast.error(result.error)
    else { toast.success("Announcement created"); setOpen(false) }
    setSubmitting(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" />Add</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Announcement</DialogTitle>
          <DialogDescription>Create a site-wide announcement</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" placeholder="Free shipping on orders over $50!" rows={3} />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={submitting}>{submitting ? "Creating..." : "Create Announcement"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function AddTestimonialDialog() {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    const form = new FormData(e.currentTarget)
    const result = await createTestimonial(form)
    if (result.error) toast.error(result.error)
    else { toast.success("Testimonial created"); setOpen(false) }
    setSubmitting(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" />Add</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Testimonial</DialogTitle>
          <DialogDescription>Add a customer testimonial</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3">
            <Label htmlFor="customer_name">Customer Name</Label>
            <Input id="customer_name" name="customer_name" placeholder="John Doe" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="content">Content</Label>
            <Textarea id="content" name="content" placeholder="Great products!" rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="rating">Rating (1-5)</Label>
              <Input id="rating" name="rating" type="number" min={1} max={5} placeholder="5" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="image_url">Image URL</Label>
              <Input id="image_url" name="image_url" placeholder="https://..." />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={submitting}>{submitting ? "Creating..." : "Create Testimonial"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function AddPageDialog() {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    const form = new FormData(e.currentTarget)
    const result = await createPage(form)
    if (result.error) toast.error(result.error)
    else { toast.success("Page created"); setOpen(false) }
    setSubmitting(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" />Add</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Page</DialogTitle>
          <DialogDescription>Create a new static page</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" placeholder="About Us" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" placeholder="about-us" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="content">Content</Label>
            <Textarea id="content" name="content" placeholder="Page content..." rows={5} />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={submitting}>{submitting ? "Creating..." : "Create Page"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function StorefrontClient({ banners, announcements, testimonials, pages }: StorefrontClientProps) {
  const [togglingId, setTogglingId] = useState<string | null>(null)

  async function handleToggleBanner(b: Banner) {
    setTogglingId(b.id)
    await toggleBanner(b.id, !b.is_active)
    setTogglingId(null)
  }

  async function handleDeleteBanner(id: string) {
    const result = await deleteBanner(id)
    if (result.error) toast.error(result.error)
    else toast.success("Banner deleted")
  }

  async function handleToggleAnnouncement(a: Announcement) {
    setTogglingId(a.id)
    await toggleAnnouncement(a.id, !a.is_active)
    setTogglingId(null)
  }

  async function handleDeleteAnnouncement(id: string) {
    const result = await deleteAnnouncement(id)
    if (result.error) toast.error(result.error)
    else toast.success("Announcement deleted")
  }

  async function handleDeleteTestimonial(id: string) {
    const result = await deleteTestimonial(id)
    if (result.error) toast.error(result.error)
    else toast.success("Testimonial deleted")
  }

  async function handleTogglePage(p: Page) {
    setTogglingId(p.id)
    await togglePage(p.id, !p.is_published)
    setTogglingId(null)
  }

  async function handleDeletePage(id: string) {
    const result = await deletePage(id)
    if (result.error) toast.error(result.error)
    else toast.success("Page deleted")
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle className="text-lg">Banners</CardTitle>
                <CardDescription>Hero banners and promotional images</CardDescription>
              </div>
            </div>
            <AddBannerDialog />
          </div>
        </CardHeader>
        <CardContent>
          {banners.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No banners yet.</p>
          ) : (
            <div className="space-y-2">
              {banners.map((banner) => (
                <div key={banner.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{banner.title || "Untitled"}</p>
                    <p className="text-xs text-muted-foreground">{banner.position} · Position {banner.sort_order}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={banner.is_active ? "success" : "secondary"}>
                      {banner.is_active ? "Active" : "Inactive"}
                    </Badge>
                    <button
                      onClick={() => handleToggleBanner(banner)}
                      disabled={togglingId === banner.id}
                      className="text-muted-foreground hover:text-foreground p-1"
                      title={banner.is_active ? "Deactivate" : "Activate"}
                    >
                      {banner.is_active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      onClick={() => handleDeleteBanner(banner.id)}
                      className="text-destructive hover:text-destructive/80 p-1"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle className="text-lg">Announcements</CardTitle>
                <CardDescription>Site-wide announcement bars</CardDescription>
              </div>
            </div>
            <AddAnnouncementDialog />
          </div>
        </CardHeader>
        <CardContent>
          {announcements.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No announcements yet.</p>
          ) : (
            <div className="space-y-2">
              {announcements.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-lg border p-3">
                  <p className="text-sm font-medium truncate flex-1 min-w-0">{a.message}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={a.is_active ? "success" : "secondary"}>
                      {a.is_active ? "Active" : "Inactive"}
                    </Badge>
                    <button
                      onClick={() => handleToggleAnnouncement(a)}
                      disabled={togglingId === a.id}
                      className="text-muted-foreground hover:text-foreground p-1"
                    >
                      {a.is_active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      onClick={() => handleDeleteAnnouncement(a.id)}
                      className="text-destructive hover:text-destructive/80 p-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle className="text-lg">Testimonials</CardTitle>
                <CardDescription>Customer reviews and testimonials</CardDescription>
              </div>
            </div>
            <AddTestimonialDialog />
          </div>
        </CardHeader>
        <CardContent>
          {testimonials.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No testimonials yet.</p>
          ) : (
            <div className="space-y-2">
              {testimonials.map((t) => (
                <div key={t.id} className="flex items-start justify-between rounded-lg border p-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{t.customer_name}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{t.content}</p>
                    {t.rating && <p className="text-xs text-yellow-500 mt-1">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</p>}
                  </div>
                  <button
                    onClick={() => handleDeleteTestimonial(t.id)}
                    className="text-destructive hover:text-destructive/80 p-1 shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle className="text-lg">Pages</CardTitle>
                <CardDescription>Static pages and content</CardDescription>
              </div>
            </div>
            <AddPageDialog />
          </div>
        </CardHeader>
        <CardContent>
          {pages.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No custom pages yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pages.map((page) => (
                  <TableRow key={page.id}>
                    <TableCell className="font-medium">{page.title}</TableCell>
                    <TableCell className="text-muted-foreground">/{page.slug}</TableCell>
                    <TableCell>
                      <Badge variant={page.is_published ? "success" : "secondary"}>
                        {page.is_published ? "Published" : "Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleTogglePage(page)}
                          disabled={togglingId === page.id}
                          className="text-muted-foreground hover:text-foreground p-1"
                          title={page.is_published ? "Unpublish" : "Publish"}
                        >
                          {page.is_published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          onClick={() => handleDeletePage(page.id)}
                          className="text-destructive hover:text-destructive/80 p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
