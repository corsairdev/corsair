ALTER TABLE "blog_post" ADD COLUMN "draft" jsonb;
--> statement-breakpoint
-- As in 0004, and it keeps the draft of a live post too, when another one takes
-- its place or it is thrown away. `draft` has the shape of a version.
CREATE OR REPLACE FUNCTION "blog_post_keep_version"() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
	not_text text[] := '{draft,live,status,published_at,updated_at}';
BEGIN
	IF OLD.status = 'published' AND (TG_OP = 'DELETE' OR NEW.slug <> OLD.slug) THEN
		RAISE EXCEPTION 'blog_post "%" is published, so its URL must keep working. Set its status to draft first.', OLD.slug;
	END IF;

	IF TG_OP = 'DELETE' THEN
		INSERT INTO blog_post_version (slug, post) VALUES (OLD.slug, to_jsonb(OLD) - 'draft');
		IF OLD.draft IS NOT NULL THEN
			INSERT INTO blog_post_version (slug, post) VALUES (OLD.slug, OLD.draft);
		END IF;
		RETURN OLD;
	END IF;

	IF to_jsonb(NEW) - 'draft' <> to_jsonb(OLD) - 'draft' THEN
		INSERT INTO blog_post_version (slug, post) VALUES (OLD.slug, to_jsonb(OLD) - 'draft');
	END IF;
	-- Not when the draft is the text that went live. Its dates are written another way.
	IF OLD.draft IS NOT NULL AND NEW.draft IS DISTINCT FROM OLD.draft
		AND OLD.draft - not_text <> to_jsonb(NEW) - not_text THEN
		INSERT INTO blog_post_version (slug, post) VALUES (OLD.slug, OLD.draft);
	END IF;
	RETURN NEW;
END
$$;
