class FolderCollaboration < ApplicationRecord
  belongs_to :folder
  belongs_to :user

  attr_accessor :email_address

  validate :user_is_not_collaborator, on: :create
  validate :user_is_not_owner

  private
    def user_is_not_collaborator
      errors.add(:email_address, "is already a collaborator on this folder") if FolderCollaboration.exists?(folder: folder, user: user)
    end

    def user_is_not_owner
      errors.add(:email_address, "is already the owner of this folder") if folder && user_id == folder.user_id
    end
end
