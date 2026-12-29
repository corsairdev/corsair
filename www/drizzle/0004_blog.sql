CREATE TABLE "blog_post" (
	"slug" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"author" text DEFAULT 'Corsair Team' NOT NULL,
	"body" jsonb NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"meta_title" text,
	"meta_description" text,
	"keywords" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"faqs" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"cover_image" text,
	"cover_alt" text,
	"share_image" text,
	CONSTRAINT "blog_post_status_check" CHECK ("status" IN ('draft', 'published')),
	CONSTRAINT "blog_post_published_at_check" CHECK ("status" = 'draft' OR "published_at" IS NOT NULL)
);
--> statement-breakpoint
CREATE TABLE "blog_image" (
	"name" text PRIMARY KEY NOT NULL,
	"content_type" text NOT NULL,
	"data" bytea NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_post_version" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	"slug" text NOT NULL,
	"post" jsonb NOT NULL,
	"saved_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "blog_post_version_slug_idx" ON "blog_post_version" USING btree ("slug","saved_at");
--> statement-breakpoint
-- In the database, so an edit made by hand is kept and checked like any other.
CREATE FUNCTION "blog_post_keep_version"() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
	IF OLD.status = 'published' AND (TG_OP = 'DELETE' OR NEW.slug <> OLD.slug) THEN
		RAISE EXCEPTION 'blog_post "%" is published, so its URL must keep working. Set its status to draft first.', OLD.slug;
	END IF;

	INSERT INTO blog_post_version (slug, post) VALUES (OLD.slug, to_jsonb(OLD));

	IF TG_OP = 'DELETE' THEN
		RETURN OLD;
	END IF;
	RETURN NEW;
END
$$;
--> statement-breakpoint
CREATE TRIGGER "blog_post_keep_version" BEFORE UPDATE OR DELETE ON "blog_post"
	FOR EACH ROW EXECUTE FUNCTION "blog_post_keep_version"();
