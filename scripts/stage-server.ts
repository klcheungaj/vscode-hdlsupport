#!/usr/bin/env node
// Stages the Lapligence (llg) language server for bundling in a VSIX by
// downloading the pinned GitHub release asset instead of building from
// source. Bump `tag` and every `asset`/`sha256` pair together to update.
//
// Flags:
//   --target <t>   VS Code target to stage (default: this host's target)
//   --print-plan   print the resolved URL/checksum/destination and exit

import { main, type ServerRelease } from './serverRelease';

export const LLG_RELEASE: ServerRelease = {
  label: 'stage-server',
  repo: 'klcheungaj/lapligence',
  tag: 'v0.5.0',
  assets: {
    'linux-x64': {
      asset: 'lapligence-0.5.0-linux-x86_64.tar.gz',
      sha256: 'aded73c930a24ba53b5e21fd79d76a7cb4fd44da3e578ae70cfd779d57c3ddf5',
    },
    'linux-arm64': {
      asset: 'lapligence-0.5.0-linux-arm64.tar.gz',
      sha256: '92170c87cc6663c3db842ad9530af469dbe1517cd1467e0878f0e7adecc44d2f',
    },
    'darwin-arm64': {
      asset: 'lapligence-0.5.0-macos-arm64.tar.gz',
      sha256: 'aa9a22daafed01ca534d3e28163235e3363272680157a5ec6e8c85cf22bb86e7',
    },
    'win32-x64': {
      asset: 'lapligence-0.5.0-windows-x86_64.zip',
      sha256: '1addf963f700b2bdee475828b81039a7aa0604b297e3bc00f2a3659ac693535f',
    },
    'win32-arm64': {
      asset: 'lapligence-0.5.0-windows-arm64.zip',
      sha256: 'd65dd37570505cc88b4865eb8b2f6e71fdcda607e5396c8e04aa5ad510611d1f',
    },
  },
  binary: 'llg_ls',
};

if (require.main === module) {
  main(LLG_RELEASE);
}
