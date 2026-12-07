import { NfcTapView } from '@/components/nfc/NfcTapView';

export default async function NfcTapPage({
  params,
}: {
  params: Promise<{ tagType: string; tagId: string }>;
}) {
  const { tagType, tagId } = await params;
  return <NfcTapView tagType={tagType} tagId={tagId} />;
}
