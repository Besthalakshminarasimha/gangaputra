import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const migration = readFileSync(
  new URL("../drizzle/migrations/0002_scope_selected_public_data_policies.sql", import.meta.url),
  "utf8",
);
const communityAccessMigration = readFileSync(
  new URL("../drizzle/migrations/0003_restrict_community_summary_access.sql", import.meta.url),
  "utf8",
);

test("carousel analytics inserts require the signed-in row owner", () => {
  assert.match(
    migration,
    /CREATE POLICY "Users can log their own views"[\s\S]*?FOR INSERT TO authenticated[\s\S]*?WITH CHECK \(auth\.uid\(\) = user_id\)/,
  );
});

test("endorsement rows are readable only by their endorser", () => {
  assert.match(
    migration,
    /CREATE POLICY "Users can view their own endorsements"[\s\S]*?FOR SELECT TO authenticated[\s\S]*?USING \(auth\.uid\(\) = endorser_id\)/,
  );
});

test("question rows are readable only by their author", () => {
  assert.match(
    migration,
    /CREATE POLICY "Users can view their own questions"[\s\S]*?FOR SELECT TO authenticated[\s\S]*?USING \(auth\.uid\(\) = user_id\)/,
  );
});

test("answer rows are readable only by their author", () => {
  assert.match(
    migration,
    /CREATE POLICY "Users can view their own answers"[\s\S]*?FOR SELECT TO authenticated[\s\S]*?USING \(auth\.uid\(\) = user_id\)/,
  );
});

test("handshake rows are readable only by their owner", () => {
  assert.match(
    migration,
    /CREATE POLICY "Users can view their own handshakes"[\s\S]*?FOR SELECT TO authenticated[\s\S]*?USING \(auth\.uid\(\) = user_id\)/,
  );
});

test("doctor review rows are readable only by their author", () => {
  assert.match(
    migration,
    /CREATE POLICY "Users can view their own reviews"[\s\S]*?FOR SELECT TO authenticated[\s\S]*?USING \(auth\.uid\(\) = user_id\)/,
  );
});

test("community summaries require a signed-in caller", () => {
  assert.match(communityAccessMigration, /get_public_community_questions\(\) FROM anon/);
  assert.match(communityAccessMigration, /get_public_community_answers\(uuid\) FROM anon/);
  assert.match(communityAccessMigration, /get_public_community_counts\(\) FROM anon/);
  assert.match(communityAccessMigration, /get_public_community_questions\(\) TO authenticated/);
  assert.match(communityAccessMigration, /get_public_community_answers\(uuid\) TO authenticated/);
  assert.match(communityAccessMigration, /get_public_community_counts\(\) TO authenticated/);
});