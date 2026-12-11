import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { Page } from "../../../../common/core/components/generic/page";
import { StreamControlWidget } from "../../../../isomorphic/core/components/stream-control-widget";
import { orpcServerSideQueryClient } from "../../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../../server/query/lib/get-query-client";

export async function HomePageView({}: PageViewInput<
  typeof Schemas.Path,
  typeof Schemas.Query
>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listPlaylists.queryOptions({
      input: { limit: null },
    }),
  );

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.getCurrentPlaylist.queryOptions(),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Page>
        <StreamControlWidget />
      </Page>
    </HydrationBoundary>
  );
}
