# Tagging a release

Choose the release tag name and the exact commit to release. Replace `<tag>` and `<commit>` below with those values.

```sh
git fetch origin --tags
git show --no-patch --oneline <commit>
git tag -a <tag> <commit> -m "Release <tag>"
git push origin refs/tags/<tag>
```

Check the commit before tagging. If the tag already exists, stop rather than moving it.
