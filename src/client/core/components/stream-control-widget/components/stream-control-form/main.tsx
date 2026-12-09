import { msg } from "@lingui/core/macro";
import { Button, Container, Group, Select } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { StreamControlFormInput } from "./types";

import { useForm } from "../../../../../../isomorphic/core/hooks/use-form";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { orpcClientSideQueryClient } from "../../../../../orpc/vars/clients";
import { Schemas } from "./schemas";

export function StreamControlForm({
  initialValues,
  onError,
  onSubmit,
}: StreamControlFormInput) {
  const { localization } = useLocalization();

  const listPlaylistsQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listPlaylists.queryOptions({
      input: { limit: null },
    }),
  );

  const { form, handleFormSubmit, submitting } = useForm({
    initialValues: initialValues,
    inputSchema: Schemas.Input,
    onError: onError,
    onSubmit: onSubmit,
    outputSchema: Schemas.Output,
  });

  const playlistSelectData = listPlaylistsQuery.data.playlists.map(
    (playlist) => ({
      label: playlist.name,
      value: playlist.id,
    }),
  );

  return (
    <Panel
      component="form"
      footer={
        <Group justify="flex-end">
          <Button loading={submitting} type="submit">
            {localization.localize(msg({ message: "Save" }))}
          </Button>
        </Group>
      }
      onSubmit={handleFormSubmit}
      title={localization.localize(msg({ message: "Settings" }))}
    >
      <Container my="auto" py="md" size="xs" w="100%">
        <Select
          data={playlistSelectData}
          description={localization.localize(
            msg({ message: "Plays when nothing is on air" }),
          )}
          key={form.key("playlist")}
          label={localization.localize(msg({ message: "Default playlist" }))}
          placeholder={localization.localize(
            msg({ message: "Select playlist" }),
          )}
          required={true}
          {...form.getInputProps("playlist")}
        />
      </Container>
    </Panel>
  );
}
